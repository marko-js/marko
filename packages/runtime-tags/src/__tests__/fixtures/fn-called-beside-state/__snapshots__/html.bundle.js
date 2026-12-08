// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const get = _resume_scoped(() => "v:" + input.title, "a0", $scope0_id);
	_html(`<output id=out>${_text_mark($scope0_id, "a", get() + n)}</output><button class=call>call</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: input.title,
		f: n,
		g: get
	});
}, 1);
