// template.marko
const $template = "<!><!><button id=toggle>toggle</button><button id=pend>pend</button><button id=settle>settle</button>";
const $walks = "b%b b b b";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_p#0:8/subscribe;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%b b b ;<!><!><button id=toggle>toggle</button><button id=pend>pend</button><button id=settle>settle</button>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	const $input_title__closures = new Set();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	let upper = false;
	let p = null;
	let resolve = void 0;
	const up = _bind_resume(() => "U" + input.title, "__tests__/template.marko_0/up", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "__tests__/template.marko_0/low", $scope0_id);
	const pick = upper ? up : low;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (p) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", p, (v) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", v)}</b>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "9:10");
				}, void 0, 1, 0, 0, 0, 0, 1);
				_subscribe($p__closures, _scope($scope2_id, { "ClosureSignalIndex:p/15": 1 }, "__tests__/template.marko", "9:4"), "__tests__/template.marko_2_p#0:8/subscribe", 0);
				return 0;
			}
		}, $scope1_id, "#text/0");
		_script($scope1_id, "__tests__/template.marko_1_input_title#0:6", 1, _filled_guard($scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_title#0:6/subscribe", $cg__input_title);
		_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_title && "__tests__/template.marko_1_input_title#0:6/subscribe"), "__tests__/template.marko_1_p#0:8/subscribe");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_3*content");
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}<button id=pend>pend</button>${_el_mark($scope0_id, "#button/2")}<button id=settle>settle</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_pick#13");
	_patch_render($scope0_id, "__tests__/template.marko_0_upper#7_up#10_low#11/setup", (($fg__input_title ? " up" : "") + ($fg__input_title ? " low" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko_0_upper#7/fill", upper);
	_patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		resolve,
		up,
		low,
		pick,
		"ClosureScopes:p/15": $p__closures,
		"ClosureScopes:input_title/14": _write_if($scope0_reason, 0) && $input_title__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		resolve: "3:6",
		up: "4:8",
		low: "5:8",
		pick: "6:8"
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:up", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:low", low, !$sg__input_title));
}, 1);
