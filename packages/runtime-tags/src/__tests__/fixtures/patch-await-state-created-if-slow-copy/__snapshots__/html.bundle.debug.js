// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2; D%c%;<button class=inc><!>:<!></button>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button class=swap>swap</button><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:7/setup"]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_start = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_start__closures = new Set();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", p, (x) => {
				const $scope2_id = _scope_id();
				let n = input.start;
				_html(`<button class=inc>${_text_mark($scope2_id, "#text/1", n)}:${_text_mark($scope2_id, "#text/2", x, 2)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko_2");
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_start#0:6/subscribe", $cg__input_start);
				_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "__tests__/template.marko_2_n#5/fill", n);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_start__closures, _scope($scope2_id, { n }, "__tests__/template.marko", "4:4", { n: "5:10" }), $cg__input_start && "__tests__/template.marko_2_input_start#0:6/subscribe");
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_scope($scope0_id, {
		input_start: $wi__input_show && ($ui__input_show || $ui__input_start) && input.start,
		p: $wi__input_show && p,
		"ClosureScopes:input_start/8": _write_if($scope0_reason, 3) && ($ui__input_start || $ui__input_show) && $input_start__closures
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		p: "1:6"
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_start#6/subscribers", "input_start");
}, 1);
