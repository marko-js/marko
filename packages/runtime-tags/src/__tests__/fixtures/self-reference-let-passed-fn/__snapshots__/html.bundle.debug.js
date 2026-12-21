// tags/caller.marko
var caller_default = _template("__tests__/tags/caller.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>call</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/caller.marko/effect#0");
	_scope($scope0_id, { input }, "__tests__/tags/caller.marko", 0, { input: 0 });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let a = {
		v: b,
		self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope0_id)
	};
	_html(`<p>${_escape(b)}</p>`);
	caller_default({ fn: a.self });
	_scope($scope0_id, { a }, "__tests__/template.marko", 0, { a: "2:6" });
}, 1);
