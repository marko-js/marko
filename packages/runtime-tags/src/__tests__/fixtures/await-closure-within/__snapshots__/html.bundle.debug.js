// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(0, 1), () => {
			const $scope3_id = _scope_id();
			let value = 1;
			_html(`<button>${_text_mark($scope3_id, "#text/1", value)}</button>${_el_mark($scope3_id, "#button/0")}`);
			_if(() => {
				if (value > 0) {
					const $scope4_id = _scope_id();
					_html(`<span>${_text_mark($scope4_id, "#text/0", value)}</span>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "7:5");
					return 0;
				}
			}, $scope3_id, "#text/2", 1, 1, 0, 0, 1);
			_script($scope3_id, "__tests__/template.marko/effect#1");
			_scope($scope3_id, { value }, "__tests__/template.marko", "4:3", { value: "5:9" });
		});
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading...");
	}, void 0, "__tests__/template.marko/content#0");
}, 1);
