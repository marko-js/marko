// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	let value = "first";
	let label = "idle";
	const $saveFn = _resume_scoped(async () => {
		label = "saving";
		await new Promise((resolve) => {
			globalThis.resume = resolve;
		});
		label = "saved";
		value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "a0", $scope0_id);
	let [save, pending] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", label)} ${_text_mark($scope0_id, "b", pending ? "pending" : "idle", 2)}</p><button>save</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", v)}</b>`);
			_scope($scope3_id, {});
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		f: label,
		h: $saveFn,
		j: save,
		l: $value__closures
	});
}, 1);
