// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const get = _resume_scoped(() => "v:" + input.title, "__tests__/template.marko/fn/$get#0", $scope0_id);
	_html(`<output id=out>${_text_mark($scope0_id, "#text/0", get() + n)}</output><button class=call>call</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		input_title: input.title,
		n,
		get
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		n: "1:6",
		get: "2:8"
	});
}, 1);
