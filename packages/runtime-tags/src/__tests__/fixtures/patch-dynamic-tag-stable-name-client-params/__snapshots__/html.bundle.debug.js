// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content !__tests__/template.marko_1",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const Box = { content: _content_resume("__tests__/template.marko_1*content", ({ show, label }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "PatchMarkedWrite:show", show);
		_patch_write($scope1_id, "PatchMarkedWrite:label", label);
		let n = 0;
		_html(`<button>${_text_mark($scope1_id, "#text/1", show ? label + n : "-")}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_patch_render($scope1_id, "__tests__/template.marko_1_show#4_label#5_n#6/setup", "show label");
		_patch_let($scope1_id, "__tests__/template.marko_1_n#6/fill", n);
		_scope($scope1_id, {
			show,
			label,
			n
		}, "__tests__/template.marko", "1:2", {
			show: "1:15",
			label: "1:21",
			n: "2:8"
		});
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : Box, {
		show: input.show,
		label: input.label
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 0, 0);
	$ui__input_show__OR__input_label && _patch_write($scope0_id, "PatchWrite:Box", Box, 1);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_show#3_input_label#4_Tag#12/setup", (($fg__input_show ? " input_show" : "") + ($fg__input_label ? " input_label" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 2) && $ui__input_show__OR__input_label && input.show,
		input_label: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_label && input.label,
		Box: $ui__input_show__OR__input_label && Box
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_label: ["input.label"],
		Box: "1:9"
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
