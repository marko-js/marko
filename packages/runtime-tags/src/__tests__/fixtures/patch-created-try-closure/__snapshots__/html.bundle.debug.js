// template.marko
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_count#0:6/subscribe;D%c%;<p><!> <!></p>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>+</button><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	const $count__closures = new Set();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", count)} ${_text_mark($scope2_id, "#text/1", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</p>`);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe", $cg__input_label);
				_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe"), "__tests__/template.marko_2_count#0:6/subscribe");
			}, void 0, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("caught");
			}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 0) && ($ui__input_show || $ui__input_label) && input.label,
		count,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 1) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		"ClosureScopes:count/8": $count__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _client_guard($scope0_reason, 0) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label");
}, 1);
