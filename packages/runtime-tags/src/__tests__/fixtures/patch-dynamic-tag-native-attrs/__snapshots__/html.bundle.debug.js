// template.marko
const $template = "<button class=inc> </button><!><!><!>";
const $walks = " D l%b%c";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2; D l%b%;<button class=inc> </button><!><!><!>" });
function $checkedChange(next) {
	console.log(next);
}
function $onClick() {
	console.log("clicked");
}
_resume("__tests__/template.marko/fn/$checkedChange#1", $checkedChange);
_resume("__tests__/template.marko/fn/$onClick#0", $onClick);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden = _unfilled_if($scope0_reason, 7), $ui__input_field__OR__input_checked = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 8), $fg__input_cls = _filled_guard($scope0_reason, 9), $fg__input_sty = _filled_guard($scope0_reason, 10), $fg__input_title = _filled_guard($scope0_reason, 11), $fg__input_x = _filled_guard($scope0_reason, 12), $fg__input_hidden = _filled_guard($scope0_reason, 13), $fg__input_field = _filled_guard($scope0_reason, 14), $fg__input_checked = _filled_guard($scope0_reason, 15);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/2", input.tag, {
		class: input.cls,
		style: input.sty,
		title: input.title,
		"data-x": input.x,
		hidden: input.hidden,
		onClick: $onClick
	}, 1, 0, 0, _write_guard($scope0_reason, 7), $scope0_reason, 7, 0, 8);
	_dynamic_tag($scope0_id, "#text/3", input.field, {
		type: "checkbox",
		checked: input.checked,
		checkedChange: $checkedChange
	}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 14);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	(!_client_guard($scope0_reason, 8) || !_client_guard($scope0_reason, 9) || !_client_guard($scope0_reason, 10) || !_client_guard($scope0_reason, 11) || !_client_guard($scope0_reason, 12) || !_client_guard($scope0_reason, 13)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tag+input_cls+input_sty+input_title+input_x+input_hidden#4", (($fg__input_tag ? " input_tag" : "") + ($fg__input_cls ? " input_cls" : "") + ($fg__input_sty ? " input_sty" : "") + ($fg__input_title ? " input_title" : "") + ($fg__input_x ? " input_x" : "") + ($fg__input_hidden ? " input_hidden" : "")).slice(1), $scope0_reason, 7);
	(!_client_guard($scope0_reason, 14) || !_client_guard($scope0_reason, 15)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_field+input_checked#5", (($fg__input_field ? " input_field" : "") + ($fg__input_checked ? " input_checked" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 6) && $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden && input.tag,
		input_cls: _write_if($scope0_reason, 5) && $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden && input.cls,
		input_sty: _write_if($scope0_reason, 4) && $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden && input.sty,
		input_title: _write_if($scope0_reason, 3) && $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden && input.title,
		input_x: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden && input.x,
		input_hidden: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_cls__OR__input_sty__OR__input_title__OR__input_x__OR__input_hidden && input.hidden,
		input_field: _write_if($scope0_reason, 15) && $ui__input_field__OR__input_checked && input.field,
		input_checked: _write_if($scope0_reason, 14) && $ui__input_field__OR__input_checked && input.checked,
		n
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		input_cls: ["input.cls"],
		input_sty: ["input.sty"],
		input_title: ["input.title"],
		input_x: ["input.x"],
		input_hidden: ["input.hidden"],
		input_field: ["input.field"],
		input_checked: ["input.checked"],
		n: "1:6"
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 8)), $fg__input_cls && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_cls", input.cls, !_server_guard($scope0_reason, 9)), $fg__input_sty && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_sty", input.sty, !_server_guard($scope0_reason, 10)), $fg__input_title && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 11)), $fg__input_x && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 12)), $fg__input_hidden && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_hidden", input.hidden, !_server_guard($scope0_reason, 13)), $fg__input_field && _unfilled_if($scope0_reason, 15) && _patch_write($scope0_id, "PatchMarkedWrite:input_field", input.field, !_server_guard($scope0_reason, 14)), $fg__input_checked && _unfilled_if($scope0_reason, 14) && _patch_write($scope0_id, "PatchMarkedWrite:input_checked", input.checked, !_server_guard($scope0_reason, 15)));
}, 1);
