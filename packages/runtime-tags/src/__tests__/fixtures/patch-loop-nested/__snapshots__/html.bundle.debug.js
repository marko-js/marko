// template.marko
const $template = "<main><!><button class=o>o</button><button class=i>i</button></main>";
const $walks = "D%b b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D%b b ;<main><!><button class=o>o</button><button class=i>i</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 0), $wi__input_note = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_note__closures = new Set();
	let outer = ["a"];
	let inner = ["x"];
	_html("<main>");
	_for_of(outer, (o) => {
		const $scope1_id = _scope_id();
		_for_of(inner, (i) => {
			const $scope2_id = _scope_id();
			_html(`<div>${_text_mark($scope2_id, "#text/0", o)}${_text_mark($scope2_id, "#text/1", i, 2)}: ${_text_mark($scope2_id, "#text/2", input.note, _write_guard($scope0_reason, 0) * 2)}</div>`);
			$cg__input_note && _patch_render($scope2_id, "__tests__/template.marko_2_input_note#0:5/subscribe");
			_subscribe($wi__input_note && $input_note__closures, _scope($scope2_id, {}, "__tests__/template.marko", "5:6"), $cg__input_note && "__tests__/template.marko_2_input_note#0:5/subscribe");
		}, 0, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_scope($scope1_id, { o }, "__tests__/template.marko", "4:4", { o: "4:8" });
	}, 0, $scope0_id, "#text/0");
	_html(`<button class=o>o</button>${_el_mark($scope0_id, "#button/1")}<button class=i>i</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_outer#6/fill", outer);
	_patch_let($scope0_id, "__tests__/template.marko_0_inner#7/fill", inner);
	_scope($scope0_id, {
		input_note: input.note,
		outer,
		inner,
		"ClosureScopes:input_note/8": $wi__input_note && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		outer: "1:6",
		inner: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_note#5/subscribers", "input_note");
}, 1);
