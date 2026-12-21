// tags/layout.marko
var layout_default = _template("__tests__/tags/layout.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html${_attr("lang", input.lang)}><head><title>t</title>${_flush_head()}</head><body>`);
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 0, 0, _write_guard($scope0_reason, 2));
	_trailers("</body></html>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, { "#html/0": _write_if($scope0_reason, 1) && _document_element }, "__tests__/tags/layout.marko", 0);
}, 1);

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $lang__closures = new Set();
	let lang = "en";
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	layout_default({
		lang,
		content: _content("__tests__/template.marko/content#0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>${_text_mark($scope1_id, "#text/1", lang)}</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_subscribe($lang__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/lang#2");
		}, $scope0_id)
	});
	_scope($scope0_id, {
		"ClosureScopes:lang/2": $lang__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0);
	_resume_branch($scope0_id);
}, 1);
