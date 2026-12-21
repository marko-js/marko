// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Foo = { content: _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const unserializable = { nested: { thing: Buffer.from("") } };
		const test = _resume_scoped(function() {
			return unserializable;
		}, "__tests__/template.marko/fn/$test#0", $scope1_id);
		_script($scope1_id, "__tests__/template.marko/effect/test#2", 0);
		_scope($scope1_id, {
			unserializable,
			test
		}, "__tests__/template.marko", "1:2", {
			unserializable: "2:10",
			test: "7:10"
		});
	}, $scope0_id) };
	Foo.content({});
}, 1);
