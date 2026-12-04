// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", Promise.reject(/* @__PURE__ */ new Error("fail")), (x) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", x)}</p>`);
			_script($scope3_id, "a0");
			_scope($scope3_id, { c: x });
		});
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "a", err.message, _write_guard($scope2_reason, 0) * 2)}`);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {});
	}, 0, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		c: n,
		d: $n__closures
	});
}, 1);
