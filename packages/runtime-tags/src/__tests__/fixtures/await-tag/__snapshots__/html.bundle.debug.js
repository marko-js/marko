// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_html("<div>");
	_await($scope0_id, "#text/0", Promise.resolve("a"), (value) => {
		const $scope1_id = _scope_id();
		_html(`Got: ${_escape(value)} ${_text_mark($scope1_id, "#text/1", count, 2)}`);
		_subscribe($count__closures, _scope($scope1_id, {}, "__tests__/template.marko", "5:4"), "__tests__/template.marko/subscribe/count#1");
	});
	_await($scope0_id, "#text/1", resolveAfter("b", 2), (value) => {
		const $scope2_id = _scope_id();
		_html(`Got: ${_escape(value)} ${_text_mark($scope2_id, "#text/1", count, 2)}`);
		_subscribe($count__closures, _scope($scope2_id, { "ClosureSignalIndex:count/5": 1 }, "__tests__/template.marko", "9:4"), "__tests__/template.marko/subscribe/count#2");
	});
	_await($scope0_id, "#text/2", resolveAfter("c", 1), (value) => {
		const $scope3_id = _scope_id();
		_html(`Got: ${_escape(value)} ${_text_mark($scope3_id, "#text/1", count, 2)}`);
		_subscribe($count__closures, _scope($scope3_id, { "ClosureSignalIndex:count/5": 2 }, "__tests__/template.marko", "13:4"), "__tests__/template.marko/subscribe/count#3");
	});
	_html(`<button>Inc</button>${_el_mark($scope0_id, "#button/3")}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/5": $count__closures
	}, "__tests__/template.marko", 0, { count: "3:6" });
}, 1);
