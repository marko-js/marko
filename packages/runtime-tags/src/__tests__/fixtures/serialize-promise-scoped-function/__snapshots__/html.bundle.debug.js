// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	const getCount = _resume_scoped(() => count, "__tests__/template.marko/fn/$getCount#0", $scope0_id);
	const promise = Promise.resolve(getCount);
	_html(`<button>inc:${_text_mark($scope0_id, "#text/1", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}<div id=ref>0</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_script($scope0_id, "__tests__/template.marko/effect/promise#2");
	_scope($scope0_id, {
		count,
		promise
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		promise: "3:8"
	});
}, 1);
