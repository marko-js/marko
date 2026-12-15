// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $other__closures = /* @__PURE__ */ new Set();
	const $value__closures = /* @__PURE__ */ new Set();
	let other = Promise.resolve("other");
	let value = Promise.resolve("first");
	const $loadFn = _resume_scoped(function() {
		value = new Promise(() => {});
	}, "a0", $scope0_id);
	let [load, pending] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", pending ? "pending" : "idle")}</p><button class=plain>plain</button>${_el_mark($scope0_id, "b")}<button class=load>load</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", other, (v) => {
			const $scope4_id = _scope_id();
			_html(`<u>${_text_mark($scope4_id, "a", v)}</u>`);
			_scope($scope4_id, {});
		});
		_subscribe($other__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>other loading</i>");
	}, void 0, "a3");
	_try($scope0_id, "e", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", value, (v) => {
			const $scope6_id = _scope_id();
			_html(`<b>${_text_mark($scope6_id, "a", v)}</b>`);
			_scope($scope6_id, {});
		});
		_subscribe($value__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a4", 0);
		_resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a5");
	_script($scope0_id, "a6");
	_script($scope0_id, "a7");
	_scope($scope0_id, {
		h: $loadFn,
		j: load,
		l: $other__closures,
		m: $value__closures
	});
}, 1);
