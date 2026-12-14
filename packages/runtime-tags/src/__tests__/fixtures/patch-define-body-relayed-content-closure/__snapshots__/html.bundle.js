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
const $Body_content__walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D%l");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}`)($template);
_shells({
	a2: "a2 !a1; D ;<button> </button>",
	a: "a;b%;<!><!><!>",
	a4: "a4;b%;<!><!><!>",
	a5: "a5;b%;<!><!><!>",
	a3: [[
		[],
		[],
		[">a>", [[""]]],
		[">a>b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Body_content__walks)};${$Body_content__template}`],
	a6: "a6,<p>off</p>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_if(() => {
		if (filters) {
			const $scope1_id = _scope_id();
			_if(() => {
				if (!filters.on) {
					const $scope6_id = _scope_id();
					_html("<p>off</p>");
					_scope($scope6_id, {});
					return 0;
				} else {
					const $scope2_id = _scope_id();
					const Body = { content: _content("a0", ({ content }) => {
						const $scope3_id = _scope_id(), $scope3_page = _page_render();
						_scope_reason();
						_html(`<span>${_text_mark($scope3_id, "a", filters.on, 1, 4, 0)}</span>`);
						_set_scope_reason(0);
						const $childScope = _peek_scope_id($scope3_id, "b", 0);
						wrap_default({ content });
						_patch_child_end();
						_scope($scope3_id, {
							_: $scope3_page && _unfilled_if() && _scope_with_id($scope2_id),
							b: _existing_scope($childScope)
						});
					}, $scope2_id) };
					_if(() => {
						if (filters) {
							const $scope4_id = _scope_id();
							_set_scope_reason(0);
							const $childScope2 = _peek_scope_id($scope4_id, "a", 1, 0, $scope2_id);
							Body.content({ content: _content("a2", () => {
								_scope_reason();
								const $scope5_id = _scope_id();
								_html(`<button>${_text_mark($scope5_id, "b", filters.on, 1, 4, 0)}</button>${_el_mark($scope5_id, "a")}`);
								_script($scope5_id, "a1");
								_scope($scope5_id, { _: _scope_with_id($scope4_id) });
							}, $scope4_id, 0) });
							_patch_child_end($childScope2, $scope2_id);
							_scope($scope4_id, {
								_: _scope_with_id($scope2_id),
								a: _existing_scope($childScope2)
							});
							return 0;
						}
					}, $scope2_id, "a", 1, $scope0_page, 1, 0, 0, ["a3"]);
					_unfilled_if() && _patch_subscribe($scope2_id, "a7", 0, 1);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) });
					return 1;
				}
			}, $scope1_id, "a", 1, $scope0_page, 1, 0, 0, ["a6", "a5"]);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a4"]);
	_fill_global_subscribe("a8", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wc", filters?.on, 1);
	_scope($scope0_id, {
		b: filters,
		c: _unfilled_if() && filters?.on
	}) || _patch_write($scope0_id, "xb", filters);
}, 1);
