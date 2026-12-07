// template.marko
function boom(message) {
	throw new Error(message);
}
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fail__closures = /* @__PURE__ */ new Set();
	_html(`<button>fail</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", "ok")}</p>`);
			_subscribe($fail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a0");
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html(`<i>inner</i>${_escape(boom("catch"))}`);
		}, 0, "a1");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, _write_guard($scope3_reason, 0))}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {});
	}, 0, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, { d: $fail__closures });
}, 1);
