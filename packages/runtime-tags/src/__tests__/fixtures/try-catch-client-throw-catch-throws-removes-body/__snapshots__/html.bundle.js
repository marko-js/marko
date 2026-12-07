// template.marko
function boom(message) {
	throw new Error(message);
}
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fail__closures = /* @__PURE__ */ new Set();
	_html(`<button class=fail>fail</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=inner>inner</button>${_el_mark($scope1_id, "a")}<span>${_text_mark($scope1_id, "b", "ok")}</span>`);
		_script($scope1_id, "a0");
		_subscribe($fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html(`<i>caught ${_escape(boom("catch"))}</i>`);
	}, 0, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, { d: $fail__closures });
}, 1);
