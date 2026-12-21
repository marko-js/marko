// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	const get = _resume_scoped(() => "v:" + input.title, "__tests__/template.marko/fn/$get#0", $scope0_id);
	_if(() => {
		if (on) {
			const $scope1_id = _scope_id();
			let x = get();
			_html(`<output id=out>${_escape(x)}</output>`);
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		input_title: input.title,
		get
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		get: "2:8"
	});
}, 1);
