// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	let value = "first";
	let label = "idle";
	const $previewFn = _resume_scoped(function() {
		label = "saved";
		value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "a0", $scope0_id);
	let [preview, loading] = _action($scope0_id, "a2");
	const $saveFn = _resume_scoped(async () => {
		label = "saving";
		await new Promise((resolve) => {
			globalThis.resume = resolve;
		});
		preview();
	}, "a1", $scope0_id);
	let [save, saving] = _action($scope0_id, "a3");
	_html(`<p>${_text_mark($scope0_id, "a", label)} ${_text_mark($scope0_id, "b", saving || loading ? "pending" : "idle", 2)}</p><button>save</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", v)}</b>`);
			_scope($scope3_id, {});
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a4", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "a5");
	_script($scope0_id, "a6");
	_scope($scope0_id, {
		f: label,
		h: $previewFn,
		j: preview,
		k: loading,
		l: $saveFn,
		n: save,
		o: saving,
		q: $value__closures
	});
}, 1);
