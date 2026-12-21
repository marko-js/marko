// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let b = x;
		let a = {
			v: b,
			self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope1_id)
		};
		_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { a }, "__tests__/template.marko", "1:2", { a: "3:8" });
	});
}, 1);
