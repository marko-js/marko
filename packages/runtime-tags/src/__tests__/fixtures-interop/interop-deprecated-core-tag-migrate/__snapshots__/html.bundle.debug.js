// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button id=inc>inc</button>${_el_mark($scope0_id, "#button/0")}<div id=out></div>`);
	_script($scope0_id, "__tests__/template.marko/effect/greeting+count#0");
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		greeting: input.greeting,
		count
	}, "__tests__/template.marko", 0, {
		greeting: "1:10",
		count: "2:6"
	});
}, 1);
