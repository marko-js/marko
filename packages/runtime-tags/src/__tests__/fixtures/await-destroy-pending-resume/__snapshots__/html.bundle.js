// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	let value = 0;
	_html(`<button>next</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", resolveAfter(value, 3), (data) => {
					const $scope4_id = _scope_id();
					_html(`<span>${_text_mark($scope4_id, "a", data)}</span>`);
					_scope($scope4_id, {});
				});
				_subscribe($value__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", 0);
				_resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: value,
		d: $value__closures
	});
}, 1);
