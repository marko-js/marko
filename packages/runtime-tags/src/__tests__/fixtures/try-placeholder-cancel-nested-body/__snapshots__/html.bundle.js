// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $attempt__closures = /* @__PURE__ */ new Set();
	let attempt = 1;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", resolveAfter("body", 3), (value) => {
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "a", value)}</p>`);
			_try($scope4_id, "b", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_await($scope5_id, "a", resolveAfter("nested", 7), (nested) => {
					_scope_id();
					_html(`<i>${_escape(nested)}</i>`);
				}, 0);
			}, void 0, (err) => {
				const $scope6_reason = _scope_reason();
				const $scope6_id = _scope_id();
				_html(`nested ${_text_mark($scope6_id, "a", err.message, _write_guard($scope6_reason, 0) * 2)}`);
				_write_if($scope6_reason, 0) && _scope($scope6_id, {});
			}, 0, "a5");
			_scope($scope4_id, {});
		});
		_subscribe($attempt__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			Cc: 1
		}), "a3", 0);
		_resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button>retry ${_text_mark($scope1_id, "b", attempt, 2)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_subscribe($attempt__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2");
	}, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, _write_guard($scope3_reason, 0))}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {});
	}, "a0", "a4");
	_scope($scope0_id, {
		b: attempt,
		c: $attempt__closures
	});
	_resume_branch($scope0_id);
}, 1);
