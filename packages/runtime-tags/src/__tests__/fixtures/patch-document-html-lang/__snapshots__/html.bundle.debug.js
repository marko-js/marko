// template.marko
const $template = "<!><html><head><title></title></head><body><h1> </h1><button> </button></body></html>";
const $walks = "b E lE l D n";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b E lE l D ;<!><html><head><title></title></head><body><h1> </h1><button> </button></body></html>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<!doctype html><html${_attr("lang", input.lang, $scope0_id, "#html/0", $scope0_reason, 0)}><head><title>${_escape(input.title, $scope0_id, "PatchTextContent:#title/1", $scope0_reason, 1)}</title>${_el_mark($scope0_id, "#title/1", $wg__input_title)}${_flush_head()}</head><body><h1>${_text_mark($scope0_id, "#text/2", input.title, $wg__input_title, $scope0_reason, 1)}</h1><button>${_text_mark($scope0_id, "#text/4", n)}</button>${_el_mark($scope0_id, "#button/3")}`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#9/fill", n);
	_scope($scope0_id, {
		n,
		"#html/0": _write_if($scope0_reason, 0) && _document_element
	}, "__tests__/template.marko", 0, { n: "7:10" });
}, 1);
