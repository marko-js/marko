// template.marko
const $template = "<main><!><button class=toggle>t</button><button class=add>+</button></main>";
const $walks = "D%b b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D%b b ;<main><!><button class=toggle>t</button><button class=add>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 0), $wi__input_note = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_note__closures = new Set();
	let show = false;
	let items = ["a"];
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html("<ul>");
			_for_of(items, (item) => {
				const $scope2_id = _scope_id();
				_html(`<li>${_text_mark($scope2_id, "#text/0", item)}: ${_text_mark($scope2_id, "#text/1", input.note, _write_guard($scope0_reason, 0) * 2)}</li>`);
				$cg__input_note && _patch_render($scope2_id, "__tests__/template.marko_2_input_note#0:5/subscribe");
				_subscribe($wi__input_note && $input_note__closures, _scope($scope2_id, {}, "__tests__/template.marko", "6:8"), $cg__input_note && "__tests__/template.marko_2_input_note#0:5/subscribe");
			}, 0, $scope1_id, "#ul/0", 1, 1, 1, "</ul>", 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "#button/1")}<button class=add>+</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_show#6/fill", show);
	_patch_let($scope0_id, "__tests__/template.marko_0_items#7/fill", items);
	_scope($scope0_id, {
		input_note: input.note,
		show,
		items,
		"ClosureScopes:input_note/8": $wi__input_note && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		show: "1:6",
		items: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_note#5/subscribers", "input_note");
}, 1);
