// template.marko
let sideEffect = 3;
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	const MyThing = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`${_text_mark($scope1_id, "#text/0", count, 2)} ${_escape(sideEffect++)}`);
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:1"), "__tests__/template.marko/subscribe/count#2");
	}, $scope0_id) };
	_html("<button>");
	_attr_content("#button/0", $scope0_id, (count, MyThing));
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		count,
		MyThing,
		"ClosureScopes:count/4": $count__closures
	}, "__tests__/template.marko", 0, {
		count: "3:5",
		MyThing: "5:8"
	});
}, 1);
