// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	const a = {
		v: b,
		self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope0_id)
	};
	const c = {
		n: 1,
		self: _resume_scoped(() => c, "__tests__/template.marko/fn/$c#1", $scope0_id)
	};
	const { v, self } = {
		v: b,
		self: _resume_scoped(() => self, "__tests__/template.marko/fn/$vSelf#2", $scope0_id)
	};
	_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, {
		a,
		c,
		v,
		self
	}, "__tests__/template.marko", 0, {
		a: "2:8",
		c: "3:8",
		v: "4:10",
		self: "4:13"
	});
}, 1);
