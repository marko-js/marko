// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $x__closures = new Set();
	let x = 1;
	const MyTag = { content: _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<div>${_text_mark($scope1_id, "#text/0", x)}</div>`);
		_subscribe($x__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/x#2");
	}, $scope0_id) };
	MyTag.content({});
	_if(() => {
		if (x || 1) {
			const $scope2_id = _scope_id();
			MyTag.content({});
			_scope($scope2_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button>${_text_mark($scope0_id, "#text/3", x)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		x,
		"ClosureScopes:x/5": $x__closures
	}, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
