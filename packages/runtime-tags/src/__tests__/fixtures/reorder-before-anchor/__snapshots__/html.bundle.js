// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("done", 1), (text) => {
			const $scope3_id = _scope_id();
			let count = 0;
			_html(`<button>${_escape(text)} ${_text_mark($scope3_id, "c", count, 2)}</button>${_el_mark($scope3_id, "a")}`);
			_script($scope3_id, "a1");
			_scope($scope3_id, { f: count });
		});
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a0");
	_await($scope0_id, "b", resolveAfter("later", 3), (text) => {
		_scope_id();
		_html(`<a>${_escape(text)}</a>`);
	}, 0);
}, 1);
