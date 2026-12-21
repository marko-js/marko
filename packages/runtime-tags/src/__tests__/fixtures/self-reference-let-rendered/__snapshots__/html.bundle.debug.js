// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let a = {
		v: b,
		self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope0_id)
	};
	_html(`<p>${_text_mark($scope0_id, "#text/0", b)} ${_escape(a.v)}</p><button class=b>b</button>${_el_mark($scope0_id, "#button/2")}<button class=log>log</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		b,
		a
	}, "__tests__/template.marko", 0, {
		b: "1:6",
		a: "2:6"
	});
}, 1);
