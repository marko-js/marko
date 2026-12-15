// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function fail() {
	throw new Error("local");
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<em> </em>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko_3*content"], "__tests__/template.marko_1_count#0:7/subscribe"]], ";D l%;<i> </i><!><!>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_value__closures = new Set();
	const $count__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", count === 1 ? fail() : input.label)}</i>`);
		_await($scope1_id, "#text/1", input.value, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "6:4");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 0) && $cg__input_label && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:5/subscribe");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_value#0:6/subscribe", 1);
		_patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:5_count#0:7/setup", _filled_guard($scope0_reason, 0) && "^input_label");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_value__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:5/subscribe"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_value#0:6/subscribe"), "__tests__/template.marko_1_count#0:7/subscribe");
	}, void 0, (error) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", error.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "7:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_label: input.label,
		count,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 0) && $input_label__closures,
		"ClosureScopes:input_value/9": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_value__closures,
		"ClosureScopes:count/10": $count__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
