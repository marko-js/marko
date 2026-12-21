// template.marko
const $template = "<!><html><head><title>t</title></head><body><button> </button></body></html>";
const $walks = "b DbD D n";
const $setup = [["_"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko _," });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<!doctype html>${_flush_head()}<html${_attr_class(input.theme, $scope0_id, "#html/0", $scope0_reason, 0)}${_attr("data-page", input.page, $scope0_id, "#html/0", $scope0_reason, 1)}${_attr("data-n", n)}><head><title>t</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#html/0": _document_element
	}, "__tests__/template.marko", 0, { n: "2:6" });
}, 1);
