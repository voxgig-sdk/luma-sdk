<?php
declare(strict_types=1);

// Host entity test

require_once __DIR__ . '/../luma_sdk.php';
require_once __DIR__ . '/Runner.php';

use PHPUnit\Framework\TestCase;
use Voxgig\Struct\Struct as Vs;

class HostEntityTest extends TestCase
{
    // main.kit.test.live.strict is true (the default is true): a live
    // request that fails, or a live test missing an input it needs,
    // fails the test.
    // An account with no record for a test to read skips it either way.
    private const LIVE_STRICT = true;

    public function test_create_instance(): void
    {
        $testsdk = LumaSDK::test(null, null);
        $ent = $testsdk->Host(null);
        $this->assertNotNull($ent);
    }

    public function test_validate(): void
    {
        $cfg = LumaConfig::shared_config();
        if (!isset($cfg["feature"]["validate"])) {
            $this->markTestSkipped('feature not present in this SDK: validate');
        }
        $client = LumaSDK::test(null, ["feature" => ["validate" => ["active" => true]]]);
        $err = null;
        try {
            $client->Host(null)->create(["email" => 1, "event_id" => 'x'], null);
        } catch (\Throwable $e) {
            $err = $e;
        }
        $this->assertSame('validate_failed', $err->sdk_code ?? null);
    }

    public function test_basic_flow(): void
    {
        $setup = host_basic_setup(null);
        // Per-op sdk-test-control.json skip.
        $_live = !empty($setup["live"]);
        foreach (["create", "update", "remove"] as $_op) {
            [$_shouldSkip, $_reason] = Runner::is_control_skipped("entityOp", "host." . $_op, $_live ? "live" : "unit");
            if ($_shouldSkip) {
                $this->markTestSkipped($_reason ?? "skipped via sdk-test-control.json");
                return;
            }
        }
        if (!empty($setup["live"]) && getenv('VOXGIG_GETONLY_GUARD') === "TRUE") {
            fwrite(STDOUT, 'LIVE STEP {"id":"host.create.0","state":"excluded","attempted":false,"reason":"GET-only live run: needs POST /v1/events/hosts/add"}' . "\n");
            fwrite(STDOUT, 'LIVE STEP {"id":"host.update.1","state":"excluded","attempted":false,"reason":"GET-only live run: needs POST /v1/events/hosts/update"}' . "\n");
            fwrite(STDOUT, 'LIVE STEP {"id":"host.remove.2","state":"excluded","attempted":false,"reason":"GET-only live run: needs POST /v1/events/hosts/remove"}' . "\n");
            $this->markTestSkipped('Live coverage incomplete: host.create.0 excluded (GET-only live run: needs POST /v1/events/hosts/add); host.update.1 excluded (GET-only live run: needs POST /v1/events/hosts/update); host.remove.2 excluded (GET-only live run: needs POST /v1/events/hosts/remove)');
        }

        $client = $setup["client"];

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // CREATE
        $host_ref01_ent = $client->Host(null);
        $host_ref01_data = Helpers::to_map(Vs::getprop(
            Vs::getpath($setup["data"], "new.host"), "host_ref01"));

        $host_ref01_data_result = $host_ref01_ent->create($host_ref01_data, null);
        $host_ref01_data = Helpers::to_map(is_object($host_ref01_data_result) && method_exists($host_ref01_data_result, 'data_get') ? $host_ref01_data_result->data_get() : $host_ref01_data_result);
        $this->assertNotNull($host_ref01_data);

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // UPDATE
        $host_ref01_data_up0_up = [
        ];

        $host_ref01_markdef_up0_name = "email";
        $host_ref01_markdef_up0_value = "Mark01-host_ref01_" . $setup["now"];
        $host_ref01_data_up0_up[$host_ref01_markdef_up0_name] = $host_ref01_markdef_up0_value;

        $host_ref01_resdata_up0_result = $host_ref01_ent->update($host_ref01_data_up0_up, null);
        $host_ref01_resdata_up0 = Helpers::to_map(is_object($host_ref01_resdata_up0_result) && method_exists($host_ref01_resdata_up0_result, 'data_get') ? $host_ref01_resdata_up0_result->data_get() : $host_ref01_resdata_up0_result);
        $this->assertNotNull($host_ref01_resdata_up0);
        $this->assertEquals($host_ref01_resdata_up0[$host_ref01_markdef_up0_name], $host_ref01_markdef_up0_value);

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }

    }
}

function host_basic_setup($extra)
{
    Runner::load_env_local();

    $entity_data_file = __DIR__ . '/../../.sdk/test/entity/host/HostTestData.json';
    $entity_data_source = file_get_contents($entity_data_file);
    $entity_data = json_decode($entity_data_source, true);

    $options = [];
    $options["entity"] = $entity_data["existing"];

    $client = LumaSDK::test($options, $extra);

    // Generate idmap.
    $idmap = [];
    foreach (["host01", "host02", "host03"] as $k) {
        $idmap[$k] = strtoupper($k);
    }

    // Whether *_ENTID supplied the idmap, read before env_override consumes
    // it: without it, the ids a live flow binds are the fixture's synthetic ones.
    $entid_env_raw = getenv("LUMA_TEST_HOST_ENTID");
    $idmap_overridden = $entid_env_raw !== false && str_starts_with(trim($entid_env_raw), "{");

    $env = Runner::env_override([
        "LUMA_TEST_HOST_ENTID" => $idmap,
        "LUMA_TEST_LIVE" => "FALSE",
        "LUMA_TEST_EXPLAIN" => "FALSE",
        "LUMA_APIKEY" => "",
    ]);

    $idmap_resolved = Helpers::to_map(
        $env["LUMA_TEST_HOST_ENTID"]);
    if ($idmap_resolved === null) {
        $idmap_resolved = Helpers::to_map($idmap);
    }

    if ($env["LUMA_TEST_LIVE"] === "TRUE") {
        $merged_opts = Vs::merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            Runner::live_client_options(),
            [
                "apikey" => $env["LUMA_APIKEY"],
            ],
            // ismap, not a plain "?? []" default: an empty PHP array is a
            // LIST, and a non-map later entry REPLACES the accumulated map in
            // merge - so the no-extras call discarded live_client_options()
            // and the apikey/server map above it.
            Vs::ismap($extra) ? $extra : new \stdClass(),
        ]);
        // "?? []" because merge legitimately answers with a stdClass when every
        // contributing entry is an EMPTY map - an SDK with no apikey and no
        // server variables generates an empty middle entry, so that is the
        // common case, not the edge one. to_map returns null for a non-array by
        // design, and the constructor takes a non-nullable array, so without the
        // fallback every such SDK died on "must be of type array, null given"
        // the moment live mode was switched on. Offline mode never reaches this
        // branch, which is why the offline suite stayed green.
        $client = new LumaSDK(Helpers::to_map($merged_opts) ?? []);
    }

    $live = $env["LUMA_TEST_LIVE"] === "TRUE";
    return [
        "client" => $client,
        "data" => $entity_data,
        "idmap" => $idmap_resolved,
        "env" => $env,
        "explain" => $env["LUMA_TEST_EXPLAIN"] === "TRUE",
        "live" => $live,
        "synthetic_only" => $live && !$idmap_overridden,
        "now" => (int)(microtime(true) * 1000),
    ];
}
