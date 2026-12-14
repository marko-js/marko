// template.marko
_shells({
	a: "a;E l%b%;<main><h1> </h1><!><!></main>",
	a2: "a2 !a0;Db%l ;<p class=pa>A <!></p><button class=ba>+</button>",
	a3: "a3 !a4;Db%l ;<p class=pb>B <!></p><button class=bb>+</button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.a) {
			const $scope1_id = _scope_id();
			let x = 0;
			_html(`<p class=pa>A ${_text_mark($scope1_id, "a", x, 2)}</p><button class=ba>+</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a1", x);
			_scope($scope1_id, { c: x });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_if(() => {
		if (input.b) {
			const $scope2_id = _scope_id();
			let y = 10;
			_html(`<p class=pb>B ${_text_mark($scope2_id, "a", y, 2)}</p><button class=bb>+</button>${_el_mark($scope2_id, "b")}`);
			_script($scope2_id, "a4");
			_patch_let($scope2_id, "a5", y);
			_scope($scope2_id, { c: y });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
	_html("</main>");
	_scope($scope0_id, {});
}, 1);
