// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	let value = "first";
	let more = false;
	let label = "idle";
	const $quietFn = _resume_scoped(function() {
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "a0", $scope0_id);
	let quiet = _action($scope0_id, "a2");
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		more = true;
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "a1", $scope0_id);
	let load = _action($scope0_id, "a3");
	_html(`<p>${_text_mark($scope0_id, "a", label)}</p><button>quiet</button>${_el_mark($scope0_id, "b")}<button>load</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", value, (v) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "a", v)}</b>`);
			_scope($scope5_id, {});
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a4", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "a5");
	_if(() => {
		if (more) {
			const $scope2_id = _scope_id();
			_try($scope2_id, "a", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", value, (v) => {
					const $scope7_id = _scope_id();
					_html(`<u>${_text_mark($scope7_id, "a", v)}</u>`);
					_scope($scope7_id, {});
				});
				_subscribe($value__closures, _scope($scope3_id, {
					_: _scope_with_id($scope2_id),
					Cn: 1
				}), "a6", 0);
				_resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<i>new placeholder</i>");
			}, void 0, "a7");
			_scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "e");
	_script($scope0_id, "a8");
	_script($scope0_id, "a9");
	_scope($scope0_id, {
		f: value,
		h: label,
		j: $quietFn,
		k: quiet,
		l: $loadFn,
		m: load,
		n: $value__closures
	});
}, 1);
