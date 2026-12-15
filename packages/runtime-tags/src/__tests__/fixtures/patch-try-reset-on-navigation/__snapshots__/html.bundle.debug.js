// template.marko
const $template = "<button class=page> </button><!><!>";
const $walks = " D l%c";
function fail(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_count#0:7/subscribe;D ;<p> </p>",
	"__tests__/template.marko": [$setup, "; D l%;<button class=page> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	const $input_label__closures = new Set();
	const $count__closures = new Set();
	let count = 0;
	_html(`<button class=page>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.error ? fail(input.error) : count === 1 ? fail("client") : input.label)}</p>`);
		_unfilled_if($scope0_reason, 0) && $cg__input_error && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_error#0:5/subscribe");
		_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:6/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_error#0:5_input_label#0:6_count#0:7/setup", ((_filled_guard($scope0_reason, 0) ? " ^input_error" : "") + (_filled_guard($scope0_reason, 1) ? " ^input_label" : "")).slice(1));
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_error__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), $cg__input_error && "__tests__/template.marko_1_input_error#0:5/subscribe"), $cg__input_label && "__tests__/template.marko_1_input_label#0:6/subscribe"), "__tests__/template.marko_1_count#0:7/subscribe");
	}, void 0, (error) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		let edits = 0;
		_html(`<button class=edit>${_text_mark($scope2_id, "#text/1", error.message, 1, 4, 0)}:${_text_mark($scope2_id, "#text/2", edits, 2)}</button>${_el_mark($scope2_id, "#button/0")}`);
		_script($scope2_id, "__tests__/template.marko_2");
		_patch_let($scope2_id, "__tests__/template.marko_2_edits#6/fill", edits);
		_scope($scope2_id, { edits }, "__tests__/template.marko", "8:4", { edits: "9:10" });
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_error: input.error,
		input_label: input.label,
		count,
		"ClosureScopes:input_error/8": _write_if($scope0_reason, 0) && $input_error__closures,
		"ClosureScopes:input_label/9": _write_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:count/10": $count__closures
	}, "__tests__/template.marko", 0, {
		input_error: ["input.error"],
		input_label: ["input.label"],
		count: "4:6"
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)));
}, 1);
