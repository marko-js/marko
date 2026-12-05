// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	let value = "first";
	let label = "idle";
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		return (value = new Promise((_, reject) => {
			globalThis.fail = reject;
		})).catch(() => {});
	}, "a0", $scope0_id);
	let [load] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", label)}</p><button>load</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", value, (v) => {
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "a", v)}</b>`);
			_scope($scope4_id, {});
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>placeholder</i>");
	}, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<s>${_text_mark($scope3_id, "a", err.message, _write_guard($scope3_reason, 0))}</s>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {});
	}, "a3", "a4");
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		e: label,
		g: $loadFn,
		i: load,
		j: $value__closures
	});
}, 1);
