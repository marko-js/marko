// template.marko
const $template = "<main><!><button class=toggle>t</button><button class=add>+</button></main>";
const $walks = "D%b b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b b ;<main><!><button class=toggle>t</button><button class=add>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_note = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_note__closures;
	let show = false;
	let items = ["a"];
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			$input_note__closures ||= new Set();
			_html("<ul>");
			_for_of(items, (item) => {
				const $scope2_id = _scope_id();
				_html(`<li>${_text_mark($scope2_id, "#text/0", item)}: ${_text_mark($scope2_id, "#text/1", input.note, _write_guard($scope0_reason, 0) * 2)}</li>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_note#1");
				_subscribe($wi__input_note && $input_note__closures, _scope($scope2_id, {}, "__tests__/template.marko", "6:8"), "__tests__/template.marko/subscribe/input_note#1");
			}, 0, $scope1_id, "#ul/0", 1, 1, 1, "</ul>", 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "#button/1")}<button class=add>+</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#2", show);
	_patch_let($scope0_id, "__tests__/template.marko/fill/items#3", items);
	_scope($scope0_id, {
		input_note: input.note,
		show,
		items,
		"ClosureScopes:input_note/8": $wi__input_note && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		show: "1:6",
		items: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note");
}, 1);
