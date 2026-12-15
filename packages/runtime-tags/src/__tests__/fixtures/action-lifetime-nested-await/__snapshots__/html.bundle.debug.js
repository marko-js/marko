// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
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
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#5/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><button>load</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (value) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", value, (v) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", v.name)}</b>`);
				_await($scope2_id, "#text/1", v.inner, (w) => {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "#text/0", w)}</em>`);
					_scope($scope3_id, {}, "__tests__/template.marko", "15:6");
				});
				_scope($scope2_id, {}, "__tests__/template.marko", "13:4");
			});
			_scope($scope1_id, {}, "__tests__/template.marko", "12:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko_0_load#6");
	_scope($scope0_id, {
		$loadFn,
		load
	}, "__tests__/template.marko", 0, {
		$loadFn: 0,
		load: "2:10"
	});
}, 1);
