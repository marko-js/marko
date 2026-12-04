// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	const a = {
		v: b,
		self: _resume_scoped(() => a, "a0", $scope0_id)
	};
	const c = {
		n: 1,
		self: _resume_scoped(() => c, "a1", $scope0_id)
	};
	const { v, self } = {
		v: b,
		self: _resume_scoped(() => self, "a2", $scope0_id)
	};
	_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		g: a,
		h: c,
		j: v,
		k: self
	});
}, 1);
