// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let b = x;
		let a = {
			v: b,
			self: _resume_scoped(() => a, "a0", $scope1_id)
		};
		_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, { f: a });
	});
}, 1);
