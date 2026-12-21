// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let foo = undefined;
	const a = {
		foo,
		bar: _resume_scoped(() => foo?.bar, "__tests__/template.marko/fn/$a#0", $scope0_id)
	};
	const b = {
		foo,
		baz: _resume_scoped(() => foo?.bar.baz, "__tests__/template.marko/fn/$b#1", $scope0_id)
	};
	const c = {
		foo: foo?.bar,
		baz: _resume_scoped(() => foo?.bar.baz, "__tests__/template.marko/fn/$c#2", $scope0_id)
	};
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}<div></div>${_el_mark($scope0_id, "#div/1")}<div></div>${_el_mark($scope0_id, "#div/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect/c#3");
	_script($scope0_id, "__tests__/template.marko/effect/b#4");
	_script($scope0_id, "__tests__/template.marko/effect/a#5");
	_scope($scope0_id, {
		foo,
		foo_bar: foo?.bar,
		a,
		b,
		c
	}, "__tests__/template.marko", 0, {
		foo: "1:5",
		foo_bar: ["foo.bar", "1:5"],
		a: "2:7",
		b: "7:7",
		c: "12:7"
	});
}, 1);
