// template.marko
const $S_content__walks = "b%c";
const $S_content__template = "<!><!><!>";
_shells({
	a3: "a3;D ;<span> </span>",
	a: "a !;b%;<!><!><!>",
	a2: [[[["a>Pa", "a3"], "a5"]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($S_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($S_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = resolveAfter("x", 1);
	const S = { content: _content("a1", ({ promise }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_await($scope2_id, "a", promise, (x) => {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "a", x, 1, 2, 0)}</span>`);
			_scope($scope3_id, {});
		}, 1, 1, 0, 0, $scope2_reason, 0);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			S.content({ promise: p });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_patch_let($scope0_id, "a4", p);
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && p });
}, 1);
