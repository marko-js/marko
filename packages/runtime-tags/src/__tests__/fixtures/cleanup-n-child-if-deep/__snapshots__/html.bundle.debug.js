// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.name, $wg__input_name)} a</div><span>${_text_mark($scope0_id, "#text/1", input.name, $wg__input_name)} a</span><p>${_text_mark($scope0_id, "#text/2", input.name, $wg__input_name)} a</p>`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/name+write#0", $wg__input_name);
	_scope($scope0_id, {
		name: input.name,
		write: input.write
	}, "__tests__/tags/child.marko", 0, {
		name: "1:9",
		write: "1:15"
	});
	$wg__input_name || _resume_branch($scope0_id);
});

// template.marko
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
			child_default({
				write,
				name: "Outer"
			});
			_if(() => {
				if (showMiddle) {
					const $scope2_id = _scope_id();
					_html("<div>");
					child_default({
						write,
						name: "Middle"
					});
					_if(() => {
						if (showInner) {
							const $scope3_id = _scope_id();
							child_default({
								write,
								name: "Inner"
							});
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
