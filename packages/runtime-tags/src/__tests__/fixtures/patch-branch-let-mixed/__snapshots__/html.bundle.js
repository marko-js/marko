// template.marko
_shells({
	a: "a !a3;E l b%;<div><h1> </h1><button class=root>+</button><!></div>",
	a2: "a2 !a0;Db%l ;<p>Seen <!></p><button class=inner>+</button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<div><h1>${_text_mark($scope0_id, "a", input.title + " #0")}</h1><button class=root>+</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let n = 0;
			_html(`<p>Seen ${_text_mark($scope1_id, "a", n, 2)}</p><button class=inner>+</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a0");
			_patch_let($scope1_id, "a1", n);
			_scope($scope1_id, { c: n });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_html("</div>");
	_script($scope0_id, "a3");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a4", $fg__input_title && "f");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		f: input.title,
		h: count
	}) || $fg__input_title && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 0));
}, 1);
