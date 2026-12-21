// template.marko
const $template = "<!----><p> </p><!><button>+</button>";
const $walks = " bD l%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; bD l%b ;<!----><p> </p><!><button>+</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<!--${_escape_comment(input.label)} ${_escape_comment(count)}-->${_el_mark($scope0_id, "#comment/0")}`);
	const $show = input.on;
	_show_start($show, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_show_end($scope0_id, "#text/2", $show, _write_guard($scope0_reason, 1), 0, 0, 1, 1, $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label+count#2", $fg__input_label && "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_label: input.label,
		count
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
