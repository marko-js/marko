// tags/child.marko
const $template$1 = "<div><!> a</div><span><!> a</span><p><!> a</p>";
const $walks$1 = "D%lD%lD%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko;D%lD%lD%;<div><!> a</div><span><!> a</span><p><!> a</p>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 1), $fg__input_write = _filled_guard($scope0_reason, 2), $cg__input_name = _client_guard($scope0_reason, 1), $cg__input_write = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.name, $wg__input_name, $scope0_reason, 1)} a</div><span>${_text_mark($scope0_id, "#text/1", input.name, $wg__input_name, $scope0_reason, 1)} a</span><p>${_text_mark($scope0_id, "#text/2", input.name, $wg__input_name, $scope0_reason, 1)} a</p>`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/name+write#0", $wg__input_name, ($fg__input_name || $fg__input_write) && ($cg__input_name || $cg__input_write ? 2 : 1), (($fg__input_name ? " name" : "") + ($fg__input_write ? " write" : "")).slice(1), (!$cg__input_name || !$cg__input_write) && "__tests__/tags/child.marko/setup/name+write#1", $scope0_reason, 0);
	_scope($scope0_id, {
		name: input.name,
		write: input.write
	}, "__tests__/tags/child.marko", 0, {
		name: "1:9",
		write: "1:15"
	}) || ($fg__input_name && _patch_write($scope0_id, "PatchMarkedWrite:name", input.name, !_server_guard($scope0_reason, 1)), $fg__input_write && _patch_write($scope0_id, "PatchMarkedWrite:write", input.write, !_server_guard($scope0_reason, 2)));
	$wg__input_name || _resume_branch($scope0_id);
});

// template.marko
const $template = "<button id=outer>Toggle Outer</button><button id=middle>Toggle Middle</button><button id=inner>Toggle Inner</button><pre></pre><!><!>";
const $walks = " b b b b%c";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; b b b b%;<button id=outer>Toggle Outer</button><button id=middle>Toggle Middle</button><button id=inner>Toggle Inner</button><pre></pre><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $showInner__closures = new Set();
	let showOuter = true;
	let showMiddle = true;
	let showInner = true;
	const write = _resume_scoped(function(msg) {
		((el) => el())(_el_read_error).innerHTML += "\n" + msg;
	}, "__tests__/template.marko/fn/$write#0", $scope0_id);
	_html(`<button id=outer>Toggle Outer</button>${_el_mark($scope0_id, "#button/0")}<button id=middle>Toggle Middle</button>${_el_mark($scope0_id, "#button/1")}<button id=inner>Toggle Inner</button>${_el_mark($scope0_id, "#button/2")}<pre></pre>${_el_mark($scope0_id, "#pre/3")}`);
	_if(() => {
		if (showOuter) {
			const $scope1_id = _scope_id();
			_html("<div>");
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			child_default({
				write,
				name: "Outer"
			});
			_patch_child_end();
			_if(() => {
				if (showMiddle) {
					const $scope2_id = _scope_id();
					_html("<div>");
					_set_scope_reason(0);
					_patch_child(1, "#childScope/0");
					child_default({
						write,
						name: "Middle"
					});
					_patch_child_end();
					_if(() => {
						if (showInner) {
							const $scope3_id = _scope_id();
							_set_scope_reason(0);
							_patch_child(2, "#childScope/0");
							child_default({
								write,
								name: "Inner"
							});
							_patch_child_end();
							_scope($scope3_id, {}, "__tests__/template.marko", "17:10");
							return 0;
						}
					}, $scope2_id, "#text/1");
					_html("</div>");
					_subscribe($showInner__closures, _scope($scope2_id, {}, "__tests__/template.marko", "14:6"), "__tests__/template.marko/subscribe/showInner#2");
					return 0;
				}
			}, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
			_html("</div>");
			_scope($scope1_id, {}, "__tests__/template.marko", "11:2");
			return 0;
		}
	}, $scope0_id, "#text/4", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_write($scope0_id, "PatchWrite:write", write, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/showOuter#3", showOuter);
	_patch_let($scope0_id, "__tests__/template.marko/fill/showMiddle#4", showMiddle);
	_patch_let($scope0_id, "__tests__/template.marko/fill/showInner#5", showInner);
	_scope($scope0_id, {
		showOuter,
		showMiddle,
		showInner,
		write,
		"ClosureScopes:showInner/10": $showInner__closures
	}, "__tests__/template.marko", 0, {
		showOuter: "1:6",
		showMiddle: "2:6",
		showInner: "3:6",
		write: "9:8"
	});
}, 1);
