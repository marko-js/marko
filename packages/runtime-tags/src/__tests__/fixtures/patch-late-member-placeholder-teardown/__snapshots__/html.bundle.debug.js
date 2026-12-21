// template.marko
const $template = "<button> </button><main><!></main>";
const $walks = " D lD%l";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#5",
	"",
	"__tests__/template.marko/content#1"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<span> </span>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D lD%;<button> </button><main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}<main>`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", resolveAfter("hi", 3), (v) => {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "#text/0", v, 0, 0, 0)}</span>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "6:6");
		}, 1, 0, 1, 0, 0);
	}, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label)}</em>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_label#2");
		_subscribe($wi__input_label && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:6"), "__tests__/template.marko/subscribe/input_label#2", $wg__input_label);
	}, void 0, "__tests__/template.marko/content#1");
	_html("</main>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		input_label: input.label,
		count,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#4", "input_label");
}, 1);
