// template.marko
const $template = "<main><button>+</button><span>parity</span><!></main>";
const $walks = "D b b%l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D b b%;<main><button>+</button><span>parity</span><!></main>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3; ;<em>note</em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_tone = _filled_guard($scope0_reason, 0), $cg__input_tone = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><button${_attr_class([
		"btn",
		input.tone,
		count % 2 && "odd"
	])}>+</button>${_el_mark($scope0_id, "#button/0")}<span class=${count % 2 ? "odd" : "even"}>parity</span>${_el_mark($scope0_id, "#span/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<em${_attr_class(input.tone, $scope1_id, "#em/0", $scope0_reason, 0)}>note</em>${_el_mark($scope1_id, "#em/0", _write_guard($scope0_reason, 0))}`);
			$cg__input_tone && _patch_render($scope1_id, "__tests__/template.marko/setup/input_tone#4");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:4");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 1);
	_html("</main>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_tone && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tone#4", "input_tone");
	!$cg__input_tone && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tone+count#2", $fg__input_tone && "input_tone");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_tone: input.tone,
		count
	}, "__tests__/template.marko", 0, {
		input_tone: ["input.tone"],
		count: "1:6"
	}) || $fg__input_tone && _patch_write($scope0_id, "PatchMarkedWrite:input_tone", input.tone, !_server_guard($scope0_reason, 0));
}, 1);
