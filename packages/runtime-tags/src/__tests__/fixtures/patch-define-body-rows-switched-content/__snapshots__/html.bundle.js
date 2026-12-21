// tags/wrap.marko
const $template = "<div><!></div>";
const $setup = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $Body_content__walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)("D%l");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template);
_shells({
	a2: "a2 !a3; Db%;<i>B <!></i>",
	a0: "a0 !a1; Db%;<i>A <!></i>",
	a: "a;b%;<!><!><!>",
	a8: [[
		[],
		[],
		[">a>", [[""]]],
		[">a>c>", $setup],
		[">a>", [[], ["a5"]]]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Body_content__walks)};${$Body_content__template}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const filters = $global().data.filters;
	const A = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<i>A ${_text_mark($scope1_id, "b", filters.on, 2, 4, 0)}</i>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) };
	const B = { content: _content_resume("a2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<i>B ${_text_mark($scope2_id, "b", filters.on, 2, 4, 0)}</i>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a3");
		_scope($scope2_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) };
	const Body = { content: _content("a4", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html(`<button>${_text_mark($scope3_id, "b", filters.on, 1, 4, 0)}</button>${_el_mark($scope3_id, "a")}`);
		const $childScope = _peek_scope_id($scope3_id, "c", 0);
		wrap_default({ content: filters.b ? B : A });
		_patch_child_end();
		_script($scope3_id, "a5");
		_unfilled_if() && _patch_subscribe($scope3_id, "a7", 0, 1);
		_scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			c: _existing_scope($childScope)
		});
	}, $scope0_id) };
	_for_of([1], (x) => {
		const $scope4_id = _scope_id();
		const $childScope2 = _peek_scope_id($scope4_id, "a", 1, 0, $scope0_id);
		Body.content({});
		_patch_child_end($childScope2, $scope0_id);
		_scope($scope4_id, { a: _existing_scope($childScope2) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a8", 0, 0);
	_fill_global_subscribe("a6", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wc", filters?.on, 1);
	_unfilled_if() && _patch_write($scope0_id, "we", A, 1);
	_unfilled_if() && _patch_write($scope0_id, "wf", B, 1);
	_scope($scope0_id, {
		b: filters,
		c: _unfilled_if() && filters?.on,
		e: _unfilled_if() && A,
		f: _unfilled_if() && B
	}) || _patch_write($scope0_id, "xb", filters);
}, 1);
