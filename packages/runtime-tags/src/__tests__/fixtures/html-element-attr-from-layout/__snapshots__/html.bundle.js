// tags/layout.marko
var layout_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html${_attr("lang", input.lang)}><head><title>t</title>${_flush_head()}</head><body>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 0, 0, _write_guard($scope0_reason, 2));
	_trailers("</body></html>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, { a: _write_if($scope0_reason, 1) && _document_element });
}, 1);

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $lang__closures = /* @__PURE__ */ new Set();
	let lang = "en";
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	layout_default({
		lang,
		content: _content("a2", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>${_text_mark($scope1_id, "b", lang)}</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a0");
			_subscribe($lang__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
		}, $scope0_id)
	});
	_scope($scope0_id, {
		c: $lang__closures,
		a: _existing_scope($childScope)
	});
	_resume_branch($scope0_id);
}, 1);
