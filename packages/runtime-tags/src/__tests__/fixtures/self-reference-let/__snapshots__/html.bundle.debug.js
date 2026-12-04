// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let a = {
		v: b,
		self: _resume_scoped(() => a, "__tests__/template.marko_0/a", $scope0_id),
		get me() {
			return a;
		}
	};
	_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { a }, "__tests__/template.marko", 0, { a: "2:6" });
}, 1);
