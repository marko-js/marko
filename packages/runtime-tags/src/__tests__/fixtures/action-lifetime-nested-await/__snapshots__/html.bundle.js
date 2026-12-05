// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = null;
	const $loadFn = _resume_scoped(function() {
		const inner = new Promise((resolve) => {
			globalThis.settleInner = resolve;
		});
		value = new Promise((resolve) => {
			globalThis.settleOuter = () => resolve({
				name: "outer",
				inner
			});
		});
	}, "a0", $scope0_id);
	let [load, pending] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", pending ? "pending" : "idle")}</p><button>load</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (value) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", value, (v) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", v.name)}</b>`);
				_await($scope2_id, "b", v.inner, (w) => {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "a", w)}</em>`);
					_scope($scope3_id, {});
				});
				_scope($scope2_id, {});
			});
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c");
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		e: $loadFn,
		g: load
	});
}, 1);
