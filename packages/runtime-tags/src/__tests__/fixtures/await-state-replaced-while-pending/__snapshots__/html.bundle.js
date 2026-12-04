// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", Promise.resolve(n), (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x)}</p>`);
		_script($scope1_id, "a0");
		_scope($scope1_id, { c: x });
	});
	_script($scope0_id, "a1");
	_scope($scope0_id, { c: n });
}, 1);
