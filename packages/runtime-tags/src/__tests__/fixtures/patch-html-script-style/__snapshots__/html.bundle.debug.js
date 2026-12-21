// template.marko
const $template = "<style></style><script><\/script><p class=x><!> <!></p><button>+</button>";
const $walks = " b bD%c%l b";
const $setup = [["PatchNonce:=#style/0=#script/1"], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko PatchNonce:=#style/0=#script/1!__tests__/template.marko/effect#0; b bD%c%l ;<style></style><script><\/script><p class=x><!> <!></p><button>+</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<style${_attr_nonce()}>${_escape_style(`.x { color: ${_to_text(input.on ? "red" : "blue")} }`, $scope0_id, "PatchTextContent:#style/0", $scope0_reason, 0)}</style>${_el_mark($scope0_id, "#style/0", _write_guard($scope0_reason, 0))}<script${_attr_nonce()}>${_escape_script(`window.__label = ${_to_text(JSON.stringify(input.label))};`, $scope0_id, "PatchTextContent:#script/1", $scope0_reason, 1)}<\/script>${_el_mark($scope0_id, "#script/1", $wg__input_label)}<p class=x>${_text_mark($scope0_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 1)} ${_text_mark($scope0_id, "#text/3", count, 2)}</p><button>+</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
