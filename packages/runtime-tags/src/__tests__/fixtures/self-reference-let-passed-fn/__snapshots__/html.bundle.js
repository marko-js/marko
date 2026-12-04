// tags/caller.marko
var caller_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { c: input });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let a = {
		v: b,
		self: _resume_scoped(() => a, "a0", $scope0_id)
	};
	_html(`<p>${_escape(b)}</p>`);
	caller_default({ fn: a.self });
	_scope($scope0_id, { g: a });
}, 1);
