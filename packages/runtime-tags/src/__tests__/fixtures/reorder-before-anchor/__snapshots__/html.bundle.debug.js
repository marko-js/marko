// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("done", 1), (text) => {
			const $scope3_id = _scope_id();
			let count = 0;
			_html(`<button>${_escape(text)} ${_text_mark($scope3_id, "#text/2", count, 2)}</button>${_el_mark($scope3_id, "#button/0")}`);
			_script($scope3_id, "__tests__/template.marko/effect#1");
			_scope($scope3_id, { count }, "__tests__/template.marko", "5:4", { count: "6:10" });
		});
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#0");
	_await($scope0_id, "#text/1", resolveAfter("later", 3), (text) => {
		const $scope4_id = _scope_id();
		_html(`<a>${_escape(text)}</a>`);
	}, 0);
}, 1);
